import { useState } from 'react';
import {
  Bell,
  Phone,
  Mail,
  Bookmark,
  Clock,
  ChevronRight,
  Headset,
  LogOut,
  Scale,
  User,
  MessageCircle,
  LayoutDashboard,
  Files,
} from 'lucide-react';
import { account, accounts, byId, names, faq } from './data';
import { app, Link, Avatar, Intro, Modal, FAQ, Choice, SectionTitle } from './ui';
import { Cards } from './market';
const methods = ['Talk to an expert', 'Request a callback', 'Email support'];
export function Contact() {
  const { query, addSupport } = app(),
    [type, T] = useState(query.has('callback') ? 1 : 0),
    [sent, S] = useState(false),
    [service, set] = useState('Personal loans'),
    [when, W] = useState('Morning');
  return (
    <>
      <Intro
        title="Talk to an expert"
        desc="Choose a topic and see how a conversation with a financial specialist would start."
        sample={false}
      />
      <section className="wrap section split contact">
        <div className="stack">
          <h2>Get in touch</h2>
          <p>
            Use fictional details for this preview. No messages are sent and no contact information is stored.
          </p>
          {methods.map((n, i) => {
            const I = [Headset, Phone, Mail][i];
            return (
              <button key={n} className={'method ' + (i === type ? 'on' : '')} onClick={() => T(i)}>
                <I />
                <div>
                  {n}
                  <small>
                    {
                      [
                        'Product questions and comparisons',
                        '+91 XXXXX XXXXX · Demo line',
                        'help@example.com · Demo address',
                      ][i]
                    }
                  </small>
                </div>
                <ChevronRight />
              </button>
            );
          })}
          <Link to="/faq" className="textBtn">
            Read common questions <ChevronRight />
          </Link>
        </div>
        <form
          className="panel"
          autoComplete="off"
          onSubmit={(e) => {
            e.preventDefault();
            e.currentTarget.reset();
            S(true);
            addSupport(methods[type], service);
          }}
        >
          <h3>{methods[type]}</h3>
          <p className="note">Demo only · Use sample information</p>
          <div className="formgrid">
            <label>
              Name
              <input required minLength={2} pattern=".*\S.*" placeholder="Aarav Sharma" />
            </label>
            <label>
              Phone number
              <input
                type="tel"
                required
                pattern="[0-9]{10}"
                inputMode="numeric"
                maxLength={10}
                title="Use a fictional 10-digit number"
                placeholder="0000000000"
              />
            </label>
            <label>
              Email
              <input type="email" required placeholder="aarav@example.com" />
            </label>
            <Choice
              label="Interested in"
              items={[...Object.values(names), 'Account support', 'Other']}
              value={service}
              set={set}
            />
            {type === 1 && (
              <Choice
                label="Preferred time"
                items={['Morning', 'Afternoon', 'Evening']}
                value={when}
                set={W}
              />
            )}
            <label className="full">
              Message
              <textarea
                required
                minLength={5}
                placeholder="I’d like to compare two offers."
                onChange={(e) =>
                  e.target.setCustomValidity(
                    e.target.value.trim().length >= 5 ? '' : 'Enter at least five characters.',
                  )
                }
              />
            </label>
          </div>
          <div className="actions">
            <button className="btn dark">
              {['Preview enquiry', 'Preview callback', 'Preview email'][type]}
            </button>
          </div>
        </form>
      </section>
      <FAQ items={faq.slice(-3)} />
      {sent && (
        <Modal title="Preview complete" close={() => S(false)}>
          <p>
            Your sample request appears under Support in the demo account. No contact details were saved and
            no message or call will be sent.
          </p>
          <div className="actions">
            <Link to="/dashboard/support" className="btn dark">
              View support
            </Link>
            <button className="btn line" onClick={() => S(false)}>
              Done
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
export function Login() {
  const { go, login } = app();
  return (
    <div className="login">
      <div className="panel center stack">
        <Avatar />
        <h1>Demo account</h1>
        <p>
          Explore Aarav Sharma’s sample profile, enquiries and saved products. No password or real account is
          needed.
        </p>
        <button
          className="btn dark"
          onClick={() => {
            login();
            go('/dashboard');
          }}
        >
          Continue as Aarav
        </button>
        <Link to="/" className="textBtn">
          Back to home
        </Link>
      </div>
    </div>
  );
}
function Enquiries({ limit = 100 }) {
  const { requests } = app();
  return (
    <div className="recordList">
      {requests.slice(0, limit).map(([id, state], i) => {
        const p = byId(id);
        return (
          <Link key={i} to={'/' + id} className="record">
            <div>
              {p.name}
              <small>
                {names[p.group]} · {p.bank}
              </small>
            </div>
            <span className="badge">{state}</span>
          </Link>
        );
      })}
    </div>
  );
}
function ComparisonHistory() {
  const { historySets, replace, go, removeSet } = app();
  return (
    <div className="recordList">
      {!historySets.length && <p>Choose two products and save your comparison to revisit it here.</p>}
      {historySets.map((s, i) => (
        <div className="record" key={i}>
          <button
            onClick={() => {
              replace(s);
              go('/' + byId(s[0]).group + '/compare');
            }}
          >
            {names[byId(s[0]).group]} <small>{s.map((id) => byId(id).name).join(' · ')}</small>
          </button>
          <button className="textBtn" onClick={() => removeSet(i)}>
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}
function Profile() {
  const { profile, setProfile, notify } = app(),
    [city, C] = useState(profile.city),
    [pref, P] = useState(profile.pref);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setProfile({ city, pref });
        notify('Demo profile updated');
      }}
    >
      <div className="formgrid">
        <label>
          Name
          <input value="Aarav Sharma" readOnly />
        </label>
        <label>
          Email
          <input value="aarav@example.com" readOnly />
        </label>
        <Choice
          label="City"
          value={city}
          set={C}
          items={['Delhi', 'Mumbai', 'Chennai', 'Pune', 'Bengaluru']}
        />
        <Choice label="Contact preference" value={pref} set={P} items={['Email', 'Phone', 'No reminders']} />
      </div>
      <div className="actions">
        <button className="btn dark">Save changes</button>
      </div>
    </form>
  );
}
export function Dashboard({ id }) {
  const { saved, requests, historySets, logout, profile, support, read, markRead, activities } = app();
  return (
    <>
      <Intro
        title={id === 0 ? 'Welcome back, Aarav' : account[id]}
        desc="Demo account · All activity is simulated and resets on refresh."
        sample={false}
      />
      <div className="wrap section dashboard">
        <aside className="accountSide">
          <div className="row">
            <Avatar />
            <div>
              Aarav Sharma<small>{profile.city} · Demo profile</small>
            </div>
          </div>
          <div>
            {account.map((n, i) => {
              const I = [LayoutDashboard, Files, Bookmark, Scale, User, Bell, MessageCircle][i];
              return (
                <Link key={n} to={accounts[i]} className={id === i ? 'current' : ''}>
                  <I />
                  {n}
                </Link>
              );
            })}
            <button onClick={logout}>
              <LogOut />
              Log out
            </button>
          </div>
        </aside>
        <div className="stack">
          {id === 0 && (
            <>
              <div className="grid stats">
                {[requests, saved, historySets].map((s, i) => (
                  <Link key={i} to={accounts[i + 1]} className="panel">
                    <h2>{s.length}</h2>
                    {account[i + 1]}
                  </Link>
                ))}
              </div>
              <div className="panel">
                <SectionTitle title="Recent enquiries">
                  <Link to={accounts[1]} className="textBtn">
                    View all
                  </Link>
                </SectionTitle>
                <Enquiries limit={3} />
              </div>
              <div className="panel stack">
                <h3>Recent activity</h3>
                {activities.slice(0, 5).map((t, i) => (
                  <p key={i}>
                    <Clock /> {t}
                  </p>
                ))}
                <Link to={accounts[6]} className="textBtn">
                  Contact support
                </Link>
              </div>
            </>
          )}
          {id === 1 && (
            <div className="panel">
              <h3>Enquiry status</h3>
              <Enquiries />
            </div>
          )}
          {id === 2 &&
            (saved.length ? (
              <Cards items={saved.map(byId)} />
            ) : (
              <div className="panel stack">
                <p>Choose a bookmark to save a product here.</p>
                <Link to="/#explore" className="textBtn">
                  Browse products
                </Link>
              </div>
            ))}
          {id === 3 && (
            <div className="panel stack">
              <h3>Saved comparisons</h3>
              <ComparisonHistory />
              <Link to="/#explore" className="textBtn">
                Compare other products
              </Link>
            </div>
          )}
          {id === 4 && (
            <div className="panel stack">
              <h3>Edit sample profile</h3>
              <Profile />
            </div>
          )}
          {id === 5 && (
            <div className="panel stack">
              <h3>{read ? 'All caught up' : '2 unread updates'}</h3>
              <p>There’s a new sample home loan in the comparison library.</p>
              <p>Your health insurance enquiry is ready to review.</p>
              {!read && (
                <button onClick={markRead} className="btn dark">
                  Mark all as read
                </button>
              )}
              <Link to="/dashboard/enquiries" className="textBtn">
                Review enquiries
              </Link>
            </div>
          )}
          {id === 6 && (
            <div className="panel stack">
              <h3>Support requests</h3>
              <div className="recordList">
                {support.map((s, i) => (
                  <div className="record" key={i}>
                    <span>{s}</span>
                    <span className="badge">Demo only</span>
                  </div>
                ))}
              </div>
              <div className="actions">
                <Link to="/contact" className="btn dark">
                  Contact support
                </Link>
                <Link to="/contact?callback=1" className="btn line">
                  Request a callback
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
